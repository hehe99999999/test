package com.xuexitong.backend.controller;

import com.xuexitong.backend.dto.AvatarRequest;
import com.xuexitong.backend.dto.LanguageRequest;
import com.xuexitong.backend.dto.MessageResponse;
import com.xuexitong.backend.dto.PasswordRequest;
import com.xuexitong.backend.dto.ResetPasswordRequest;
import com.xuexitong.backend.model.UserProfile;
import com.xuexitong.backend.service.UserService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**账号管理页面的 REST 接口*/
@RestController
@RequestMapping(value = "/api/user", produces = "application/json;charset=UTF-8")
public class UserController {

    private final UserService userService;

    /** 构造方法注入：由 Spring 把 UserService 传进来*/
    public UserController(UserService userService) {
        this.userService = userService;
    }

    /** 查询用户资料 */
    @GetMapping("/profile")
    public UserProfile getProfile() {
        return userService.getProfile();
    }

    /** 修改密码*/
    @PostMapping("/password")
    public MessageResponse updatePassword(@RequestBody PasswordRequest request) {
        return new MessageResponse(userService.updatePassword(request));
    }

    /** 保存头像 */
    @PostMapping("/avatar")
    public MessageResponse saveAvatar(@RequestBody AvatarRequest request) {
        return new MessageResponse(userService.saveAvatar(request));
    }

    /** 注销账号 */
    @PostMapping("/deactivate")
    public MessageResponse deactivateAccount() {
        return new MessageResponse(userService.deactivateAccount());
    }

    /** 切换语言*/
    @PostMapping("/language")
    public MessageResponse switchLanguage(@RequestBody LanguageRequest request) {
        return new MessageResponse(userService.switchLanguage(request));
    }

    /** 重置密码 */
    @PostMapping("/reset-password")
    public MessageResponse resetPassword(@RequestBody ResetPasswordRequest request) {
        return new MessageResponse(userService.resetPassword(request));
    }
}
