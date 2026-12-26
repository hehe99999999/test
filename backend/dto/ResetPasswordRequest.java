package com.xuexitong.backend.dto;

/** 忘记密码/重置密码请求体 */
public class ResetPasswordRequest {

    private String code;

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }
}
