package com.swp391.pimsbackend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;

    @Column(nullable = false)
    private boolean approved;

    @Column(nullable = false)
    private boolean profileComplete;

    private String fullName;
    private String phone;
    private String department;

    public User() {
    }

    public User(Long id, String username, String password, String role, boolean approved, boolean profileComplete, String fullName, String phone, String department) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.role = role;
        this.approved = approved;
        this.profileComplete = profileComplete;
        this.fullName = fullName;
        this.phone = phone;
        this.department = department;
    }

    public User(String username, String password, String role, boolean approved, boolean profileComplete, String fullName, String phone, String department) {
        this.username = username;
        this.password = password;
        this.role = role;
        this.approved = approved;
        this.profileComplete = profileComplete;
        this.fullName = fullName;
        this.phone = phone;
        this.department = department;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public boolean isApproved() {
        return approved;
    }

    public void setApproved(boolean approved) {
        this.approved = approved;
    }

    public boolean isProfileComplete() {
        return profileComplete;
    }

    public void setProfileComplete(boolean profileComplete) {
        this.profileComplete = profileComplete;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}
