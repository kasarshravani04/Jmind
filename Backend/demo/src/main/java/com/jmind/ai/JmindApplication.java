package com.jmind.ai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.jmind.ai")
public class JmindApplication {

    public static void main(String[] args) {
        SpringApplication.run(JmindApplication.class, args);
    }
}