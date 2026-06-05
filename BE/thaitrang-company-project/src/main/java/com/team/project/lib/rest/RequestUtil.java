package com.team.project.lib.rest;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.util.StringUtils;

import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

public class RequestUtil {
    private static final String[] IP_HEADER_CANDIDATES = {
            "X-Forwarded-For",
            "Proxy-Client-IP",
            "WL-Proxy-Client-IP",
            "HTTP_X_FORWARDED_FOR",
            "HTTP_X_FORWARDED",
            "HTTP_X_CLUSTER_CLIENT_IP",
            "HTTP_CLIENT_IP",
            "HTTP_FORWARDED_FOR",
            "HTTP_FORWARDED",
            "HTTP_VIA",
            "REMOTE_ADDR"
    };

    public static void setResponseCookie(HttpServletResponse response, String key, String value, String domain, long maxAge) {
        String encode = URLEncoder.encode(value, StandardCharsets.UTF_8);//UriEncoder.encode(value)
        Cookie cookie = new Cookie(key, encode);
        cookie.setPath("/");
        cookie.setDomain(domain);
        cookie.setHttpOnly(true);
        cookie.setMaxAge(Math.toIntExact(maxAge));
        response.addCookie(cookie);
    }

    public static String getHeader(HttpServletRequest request, String key) {
        if (request == null || key == null)
            return null;
        return request.getHeader(key);
    }

    public static String getRemoteHost(HttpServletRequest request) {
        if (request == null) {
            return null;
        }
        String prefer = request.getHeader("referer");
        if (StringUtils.hasText(prefer)) {
            return URI.create(prefer).getHost();
        }
        String origin = request.getHeader("origin");
        if (StringUtils.hasText(origin)) {
            return URI.create(origin).getHost();
        }
        return "0:0:0:0:0:0:0:1".equals(request.getRemoteHost()) ? "localhost" : request.getRemoteHost();
    }

    public static String getRemoteIp(HttpServletRequest request) {
        if (request == null) {
            return null;
        }
        for (String header : IP_HEADER_CANDIDATES) {
            String ip = request.getHeader(header);
            if (ip != null && !ip.isEmpty() && !"unknown".equalsIgnoreCase(ip)) {
                return ip;
            }
        }
        return request.getRemoteAddr();
    }

    public static String getUserAgent(HttpServletRequest request) {
        return request.getHeader("User-Agent");
    }

}
