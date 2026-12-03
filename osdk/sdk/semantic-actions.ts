// Generated from the Maker action metadata.
export const actions = {
  "open-mail-inbox": {
    "displayName": "受信箱を開く",
    "parameters": [
      {
        "name": "inboxId",
        "displayName": "受信箱",
        "required": true
      },
      {
        "name": "cursor",
        "displayName": "ページカーソル",
        "required": false
      }
    ]
  },
  "close-mail-inbox": {
    "displayName": "受信箱を閉鎖する",
    "parameters": [
      {
        "name": "inboxId",
        "displayName": "受信箱",
        "required": true
      },
      {
        "name": "reason",
        "displayName": "閉鎖理由",
        "required": true
      }
    ]
  },
  "rotate-mail-key": {
    "displayName": "リレーアクセス鍵を更新する",
    "parameters": [
      {
        "name": "inboxId",
        "displayName": "受信箱",
        "required": true
      },
      {
        "name": "keyGroup",
        "displayName": "鍵グループ",
        "required": true
      }
    ]
  }
} as const;
