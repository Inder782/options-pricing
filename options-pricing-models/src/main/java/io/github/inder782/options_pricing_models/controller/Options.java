package io.github.inder782.options_pricing_models.controller;

import io.github.inder782.options_pricing_models.Service.BlackScholesPricing;
import io.github.inder782.options_pricing_models.dto.OptionsReq;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Options {
    private final BlackScholesPricing blackScholesPricing;

    public Options(BlackScholesPricing blackScholesPricing) {

        this.blackScholesPricing = blackScholesPricing;
    }

    @PostMapping("/black-scholes")
    public double blackScholesPrice(@RequestBody OptionsReq request) {
        return blackScholesPricing.calculatePrice(request);
    }
}
