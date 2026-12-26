package com.xuexitong.backend.dto;

/**
 * 简单的消息返回体：{"message": "操作提示"}。
 * 与现有 Vue 页面中 mock 的成功/失败返回格式保持一致。
 */
public class MessageResponse {

    private String message;

    public MessageResponse() {
    }

    public MessageResponse(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
