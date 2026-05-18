package com.shopzone.ecommerce.controller;

import com.shopzone.ecommerce.dto.*;
import com.shopzone.ecommerce.entity.User;
import com.shopzone.ecommerce.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {
    
    private final CartService cartService;
    
    @GetMapping
    public ResponseEntity<CartDTO> getCart(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(cartService.getCartByUserId(user.getId()));
    }
    
    @PostMapping("/add")
    public ResponseEntity<CartDTO> addToCart(@AuthenticationPrincipal User user,
                                              @Valid @RequestBody AddToCartRequest request) {
        return ResponseEntity.ok(cartService.addToCart(user.getId(), request));
    }
    
    @PutMapping("/item/{itemId}")
    public ResponseEntity<CartDTO> updateCartItem(@AuthenticationPrincipal User user,
                                                   @PathVariable Long itemId,
                                                   @RequestParam int quantity) {
        return ResponseEntity.ok(cartService.updateCartItem(user.getId(), itemId, quantity));
    }
    
    @DeleteMapping("/item/{itemId}")
    public ResponseEntity<CartDTO> removeFromCart(@AuthenticationPrincipal User user,
                                                   @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.removeFromCart(user.getId(), itemId));
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(@AuthenticationPrincipal User user) {
        cartService.clearCart(user.getId());
        return ResponseEntity.ok().build();
    }
}
