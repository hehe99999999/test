package com.xuexitong.backend.model;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;

import java.util.List;

/** 账号管理页面展示的用户资料*/
@JsonPropertyOrder({"id", "name", "gender", "phone", "units", "avatar"})
public class UserProfile {

    private String id;
    private String name;
    private String gender;
    private String phone;
    private List<Unit> units;
    private String avatar;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public List<Unit> getUnits() {
        return units;
    }

    public void setUnits(List<Unit> units) {
        this.units = units;
    }

    public String getAvatar() {
        return avatar;
    }

    public void setAvatar(String avatar) {
        this.avatar = avatar;
    }

    /** 单位信息，对应页面上“单位”下面的一条记录 */
    @JsonPropertyOrder({"name", "desc"})
    public static class Unit {

        private String name;
        private String desc;

        public Unit() {
        }

        public Unit(String name, String desc) {
            this.name = name;
            this.desc = desc;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getDesc() {
            return desc;
        }

        public void setDesc(String desc) {
            this.desc = desc;
        }
    }
}
