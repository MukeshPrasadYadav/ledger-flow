package com.mukesh.order_service.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.beans.BeanProperty;

@Configuration
public class Appconfig {

    @Bean
    public RestClient restClient(){
        return RestClient.builder().build();
        }
    }



