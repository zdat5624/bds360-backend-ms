package com.example.listing_service.common.config;

import org.springdoc.core.utils.SpringDocUtils;
import org.springframework.context.annotation.Configuration;

import com.example.listing_service.security.annotation.CurrentUser;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.servers.Server;
import jakarta.annotation.PostConstruct;

@Configuration
@OpenAPIDefinition(
        info = @Info(title = "BDS360 - Listing Service API", version = "1.0", description = "API quản lý bài đăng bất động sản, danh mục, địa chỉ và gói VIP", contact = @Contact(name = "Dev Team", email = "dev@bds360.vn")),
        servers = @Server(url = "http://localhost:8080", description = "API Gateway"),
        security = @SecurityRequirement(name = "bearerAuth"))
@SecurityScheme(name = "bearerAuth", type = SecuritySchemeType.HTTP, scheme = "bearer", bearerFormat = "JWT", description = "Nhập mã JWT Token của bạn vào đây (Không cần gõ chữ 'Bearer ')")
public class OpenApiConfig {

    @PostConstruct
    public void init() {
        // 1. Dạy Swagger bỏ qua tham số @CurrentUser để không bị lỗi 500 (Infinite
        // Recursion)
        SpringDocUtils.getConfig().addAnnotationsToIgnore(CurrentUser.class);
    }
}