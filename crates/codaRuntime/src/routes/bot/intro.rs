//! `POST /api/bot/intro`：兼容旧版前端/接力客户端的开场白端点，直接返回本地预置开场与推荐（NDJSON，零模型调用）。
use super::registry::{isValidBotFile, presetBotIntro};
use crate::{
    routes::{Caller, Control, Fail, Out, invalidField},
    turn::TurnError,
};
use axum::{
    body::Body,
    http::{HeaderValue, StatusCode, header},
    response::Response,
};
use serde_json::{Map, Value, json};

pub(super) async fn handle(
    control: &Control,
    _caller: &Caller,
    input: &Map<String, Value>,
) -> Result<Out, Fail> {
    let Some(file) = input
        .get("file")
        .and_then(Value::as_str)
        .filter(|s| isValidBotFile(s))
        .map(str::to_owned)
    else {
        return Err(invalidField("file"));
    };

    let host = control.desktopHost.clone();
    let intro = tokio::task::spawn_blocking(move || -> Result<Value, TurnError> {
        let home = host.ensureBotHome()?;
        let bots = host.listBotSummariesSync(&home, false)?;
        let Some(bot) = bots
            .iter()
            .find(|item| item["file"].as_str() == Some(file.as_str()))
        else {
            return Err(TurnError::new(
                StatusCode::NOT_FOUND,
                "Coda 不存在，请刷新列表",
            ));
        };
        if bot["isDefault"].as_bool() == Some(true) {
            return Err(TurnError::bad("默认 Coda 的开场推荐是固定的"));
        }
        if bot["preset"].is_string() && bot["intro"].is_object() {
            return Ok(bot["intro"].clone());
        }
        let botName = bot["name"].as_str().unwrap_or("新对话");
        let persona = bot["persona"].as_str();
        let memberNames = bot["members"].as_array().map(|arr| {
            let memberFiles: Vec<&str> = arr.iter().filter_map(Value::as_str).collect();
            bots.iter()
                .filter(|item| {
                    item["file"]
                        .as_str()
                        .is_some_and(|f| memberFiles.contains(&f))
                })
                .filter_map(|item| item["name"].as_str().map(str::to_owned))
                .collect::<Vec<_>>()
        });
        let preset = presetBotIntro(&file, botName, memberNames.as_deref(), persona);
        Ok(json!({
            "greeting": preset.greeting,
            "suggestions": preset.suggestions,
        }))
    })
    .await
    .map_err(|_| super::super::unavailable())??;

    let body = format!(
        "{}\n{}\n",
        json!({
            "type": "intro",
            "greeting": intro["greeting"],
            "suggestions": intro["suggestions"],
        }),
        json!({ "type": "done" }),
    );
    let mut response = Response::new(Body::from(body));
    let headers = response.headers_mut();
    headers.insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("application/x-ndjson; charset=utf-8"),
    );
    headers.insert(
        header::CACHE_CONTROL,
        HeaderValue::from_static("no-cache, no-transform"),
    );
    headers.insert("x-accel-buffering", HeaderValue::from_static("no"));
    Ok(Out::Raw(response))
}
