package com.xuexitong.backend.service;

import com.xuexitong.backend.dto.AvatarRequest;
import com.xuexitong.backend.dto.LanguageRequest;
import com.xuexitong.backend.dto.PasswordRequest;
import com.xuexitong.backend.dto.ResetPasswordRequest;
import com.xuexitong.backend.model.UserProfile;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class UserService {

    /** 内存中的当前用户资料 */
    private final UserProfile profile = new UserProfile();

    public UserService() {
        initProfile();
    }

    /**  Service 层写死初始数据 */
    private void initProfile() {
        profile.setId("301692714");
        profile.setName("贺梓涵");
        profile.setGender("male");
        profile.setPhone("177****0053");
        profile.setUnits(List.of(new UserProfile.Unit("重庆理工大学", "学号/工号:12523020119")));
        profile.setAvatar("/resource/头像.png");
    }

    /** 查询当前账号资料 */
    public UserProfile getProfile() {
        return profile;
    }

    /** 修改密码 */
    public String updatePassword(PasswordRequest request) {
        if (request == null
                || isBlank(request.getOldPwd())
                || isBlank(request.getNewPwd())
                || isBlank(request.getConfirmPwd())) {
            throw new IllegalArgumentException("密码不能为空！");
        }
        if (request.getOldPwd().equals(request.getNewPwd())) {
            throw new IllegalArgumentException("新密码不能与旧密码相同！");
        }
        if (!request.getNewPwd().equals(request.getConfirmPwd())) {
            throw new IllegalArgumentException("两次输入的新密码不一致！");
        }
        return "密码修改成功！";
    }

    /** 保存头像 */
    public String saveAvatar(AvatarRequest request) {
        if (request == null || isBlank(request.getAvatarUrl())) {
            throw new IllegalArgumentException("头像地址不能为空！");
        }
        profile.setAvatar(request.getAvatarUrl());
        return "头像保存成功！";
    }

    /** 注销账号 */
    public String deactivateAccount() {
        return "账号已注销 (演示)";
    }

    /** 切换语言 */
    public String switchLanguage(LanguageRequest request) {
        String lang = request == null ? null : request.getLang();
        return "en".equals(lang) ? "Language switched to English!" : "语言已切换！";
    }

    /** 重置密码 */
    public String resetPassword(ResetPasswordRequest request) {
        if (request == null || isBlank(request.getCode())) {
            throw new IllegalArgumentException("请输入验证码！");
        }
        return "密码已重置！";
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
