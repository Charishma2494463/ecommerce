package com.shopzone.ecommerce.dto;

import lombok.*;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStats {
    private long totalProducts;
    private long totalOrders;
    private BigDecimal totalRevenue;
    private long outOfStockCount;
    private long pendingOrders;
    private long deliveredOrders;
}
