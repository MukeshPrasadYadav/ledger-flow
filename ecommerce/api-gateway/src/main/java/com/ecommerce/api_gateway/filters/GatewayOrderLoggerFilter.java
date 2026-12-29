package com.ecommerce.api_gateway.filters;

import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;


@Component
@Slf4j
public class GatewayOrderLoggerFilter extends AbstractGatewayFilterFactory<GatewayOrderLoggerFilter.config> {

    public GatewayOrderLoggerFilter(){
        super(config.class);
    }

    @Override
    public GatewayFilter apply(config config) {
        return (exchange, chain) -> {
            log.info("Gateway logger filter pre: {}",exchange.getRequest().getURI());

            return chain.filter(exchange).then(Mono.fromRunnable(()->{
                log.info("Gateway logger filter post : {}",exchange.getResponse().getStatusCode());
            }));
        };
    }


    public static class config{

    }
}
