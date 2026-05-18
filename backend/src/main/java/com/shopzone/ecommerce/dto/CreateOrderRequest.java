package com.shopzone.ecommerce.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateOrderRequest {
    
    @NotBlank(message = "Shipping address is required")
    private String shippingAddress;
    
    private String shippingCity;
    
    private String shippingState;
    
    private String shippingZipCode;
    
    @NotBlank(message = "Phone number is required")
    private String phone;
    
    private String notes;
}
