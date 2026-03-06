package io.github.inder782.options_pricing_models.dto;

import io.github.inder782.options_pricing_models.enums.OptionType;

public class OptionsReq {

    private double underlyingPrice;
    private double strikePrice;
    private double timeToExpiry;
    private double riskFreeRate;
    private double volatility;
    private OptionType optionType;

    public OptionType getOptionType() {
        return optionType;
    }

    public void setOptionType(OptionType optionType) {
        this.optionType = optionType;
    }

    public double getTimeToExpiry() {
        return timeToExpiry;
    }

    public void setTimeToExpiry(double timeToExpiry) {
        this.timeToExpiry = timeToExpiry;
    }

    public double getRiskFreeRate() {
        return riskFreeRate;
    }

    public void setRiskFreeRate(double riskFreeRate) {
        this.riskFreeRate = riskFreeRate;
    }

    public double getVolatility() {
        return volatility;
    }

    public void setVolatility(double volatility) {
        this.volatility = volatility;
    }

    public double getStrikePrice() {
        return strikePrice;
    }

    public void setStrikePrice(double strikePrice) {
        this.strikePrice = strikePrice;
    }

    public double getUnderlyingPrice() {
        return underlyingPrice;
    }

    public void setUnderlyingPrice(double underlyingPrice) {
        this.underlyingPrice = underlyingPrice;
    }

    @Override
    public String toString() {
        return "OptionsReq{" +
                "underlyingPrice=" + underlyingPrice +
                ", strikePrice=" + strikePrice +
                ", timeToExpiry=" + timeToExpiry +
                ", riskFreeRate=" + riskFreeRate +
                ", volatility=" + volatility +
                '}';
    }
}

