package io.github.inder782.options_pricing_models.Service;

import io.github.inder782.options_pricing_models.dto.OptionsReq;
import org.springframework.stereotype.Service;

@Service
public class BlackScholesPricing {

    public double calculatePrice(OptionsReq dto) {
        validate(dto);
        return switch(dto.getOptionType()){
            case CE -> calculateCallPrice(dto);
            case PE -> calculatePutPrice(dto);
        };
    }

    public double calculateCallPrice(OptionsReq dto){
        // extract data from DTO
        double S = dto.getUnderlyingPrice();
        double K = dto.getStrikePrice();
        double T = dto.getTimeToExpiry();
        double r = dto.getRiskFreeRate();
        double sigma = dto.getVolatility();

        // Calculate d1 and d2
        double d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * T) / (sigma * Math.sqrt(T));
        double d2 = d1 - sigma * Math.sqrt(T);

        // Calculate call price: C = S * N(d1) - K * e^(-rT) * N(d2)
        double callPrice = S * cumulativeNormalDistribution(d1) -
                          K * Math.exp(-r * T) * cumulativeNormalDistribution(d2);

        return callPrice;
    }

    public double calculatePutPrice(OptionsReq dto){
        // extract data from DTO
        double S = dto.getUnderlyingPrice();
        double K = dto.getStrikePrice();
        double T = dto.getTimeToExpiry();
        double r = dto.getRiskFreeRate();
        double sigma = dto.getVolatility();

        // Calculate d1 and d2
        double d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * T) / (sigma * Math.sqrt(T));
        double d2 = d1 - sigma * Math.sqrt(T);

        // Calculate put price: P = K * e^(-rT) * N(-d2) - S * N(-d1)
        double putPrice = K * Math.exp(-r * T) * cumulativeNormalDistribution(-d2) -
                         S * cumulativeNormalDistribution(-d1);

        return putPrice;
    }

    // Cumulative standard normal distribution function using error function approximation
    private double cumulativeNormalDistribution(double x) {
        return 0.5 * (1.0 + erf(x / Math.sqrt(2.0)));
    }

    // Error function approximation (used for normal distribution)
    private double erf(double x) {
        // Abramowitz and Stegun approximation
        double a1 =  0.254829592;
        double a2 = -0.284496736;
        double a3 =  1.421413741;
        double a4 = -1.453152027;
        double a5 =  1.061405429;
        double p  =  0.3275911;

        int sign = x < 0 ? -1 : 1;
        x = Math.abs(x);

        double t = 1.0 / (1.0 + p * x);
        double y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

        return sign * y;
    }

    private void validate(OptionsReq dto) {
        if (dto == null) throw new IllegalArgumentException("Request is required");
        if (dto.getOptionType() == null) throw new IllegalArgumentException("optionType is required");
        if (dto.getUnderlyingPrice() <=0) throw new IllegalArgumentException("underlyingPrice must be >0");
        if (dto.getStrikePrice() <=0) throw new IllegalArgumentException("strikePrice must be >0");
        if (dto.getTimeToExpiry() <=0) throw new IllegalArgumentException("timeToExpiry must be >0");
        if (dto.getVolatility() <=0) throw new IllegalArgumentException("volatility must be >0");
    }
}
