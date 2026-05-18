package com.shopzone.ecommerce.config;

import com.shopzone.ecommerce.entity.*;
import com.shopzone.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {
    
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            initializeCategories();
            initializeProducts();
            initializeUsers();
            log.info("Sample data initialized successfully!");
        }
    }
    
    private void initializeCategories() {
        List<Category> categories = Arrays.asList(
            Category.builder().name("Electronics").description("Electronic devices and gadgets").imageUrl("https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400").build(),
            Category.builder().name("Fashion").description("Clothing and accessories").imageUrl("https://images.unsplash.com/photo-1445205170230-053b83016050?w=400").build(),
            Category.builder().name("Books").description("Books and literature").imageUrl("https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400").build(),
            Category.builder().name("Home & Kitchen").description("Home and kitchen essentials").imageUrl("https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400").build(),
            Category.builder().name("Sports & Fitness").description("Sports equipment and fitness gear").imageUrl("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400").build()
        );
        categoryRepository.saveAll(categories);
    }
    
    private void initializeProducts() {
        Category electronics = categoryRepository.findByName("Electronics").orElseThrow();
        Category fashion = categoryRepository.findByName("Fashion").orElseThrow();
        Category books = categoryRepository.findByName("Books").orElseThrow();
        Category homeKitchen = categoryRepository.findByName("Home & Kitchen").orElseThrow();
        Category sports = categoryRepository.findByName("Sports & Fitness").orElseThrow();
        
        List<Product> products = Arrays.asList(
            // Electronics (5 products)
            Product.builder().name("iPhone 15 Pro").description("Latest Apple smartphone with A17 Pro chip, 48MP camera system").price(new BigDecimal("999.99")).imageUrl("https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400").quantity(5).rating(new BigDecimal("4.8")).category(electronics).build(),
            Product.builder().name("Samsung Galaxy S24").description("Flagship Android phone with AI features").price(new BigDecimal("899.99")).imageUrl("https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400").quantity(5).rating(new BigDecimal("4.7")).category(electronics).build(),
            Product.builder().name("MacBook Pro 14\"").description("Apple M3 Pro chip, 18GB RAM, 512GB SSD").price(new BigDecimal("1999.99")).imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400").quantity(5).rating(new BigDecimal("4.9")).category(electronics).build(),
            Product.builder().name("Sony WH-1000XM5").description("Premium wireless noise-canceling headphones").price(new BigDecimal("349.99")).imageUrl("https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400").quantity(5).rating(new BigDecimal("4.6")).category(electronics).build(),
            Product.builder().name("iPad Air").description("10.9-inch Liquid Retina display, M1 chip").price(new BigDecimal("599.99")).imageUrl("https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400").quantity(5).rating(new BigDecimal("4.7")).category(electronics).build(),
            
            // Fashion (5 products)
            Product.builder().name("Classic Denim Jacket").description("Vintage-style denim jacket, 100% cotton").price(new BigDecimal("89.99")).imageUrl("https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400").quantity(5).rating(new BigDecimal("4.5")).category(fashion).build(),
            Product.builder().name("Running Sneakers").description("Lightweight running shoes with cushioned sole").price(new BigDecimal("129.99")).imageUrl("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400").quantity(5).rating(new BigDecimal("4.6")).category(fashion).build(),
            Product.builder().name("Leather Handbag").description("Premium leather handbag with multiple compartments").price(new BigDecimal("199.99")).imageUrl("https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400").quantity(5).rating(new BigDecimal("4.4")).category(fashion).build(),
            Product.builder().name("Summer Dress").description("Floral print summer dress, breathable fabric").price(new BigDecimal("59.99")).imageUrl("https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400").quantity(5).rating(new BigDecimal("4.3")).category(fashion).build(),
            Product.builder().name("Classic Watch").description("Elegant analog watch with leather strap").price(new BigDecimal("249.99")).imageUrl("https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400").quantity(5).rating(new BigDecimal("4.7")).category(fashion).build(),
            
            // Books (5 products)
            Product.builder().name("The Great Gatsby").description("Classic American novel by F. Scott Fitzgerald").price(new BigDecimal("14.99")).imageUrl("https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400").quantity(5).rating(new BigDecimal("4.6")).category(books).build(),
            Product.builder().name("Clean Code").description("A Handbook of Agile Software Craftsmanship").price(new BigDecimal("39.99")).imageUrl("https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400").quantity(5).rating(new BigDecimal("4.8")).category(books).build(),
            Product.builder().name("Atomic Habits").description("Tiny Changes, Remarkable Results by James Clear").price(new BigDecimal("24.99")).imageUrl("https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400").quantity(5).rating(new BigDecimal("4.9")).category(books).build(),
            Product.builder().name("The Alchemist").description("Paulo Coelho's masterpiece about following dreams").price(new BigDecimal("16.99")).imageUrl("https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400").quantity(5).rating(new BigDecimal("4.7")).category(books).build(),
            Product.builder().name("1984").description("George Orwell's dystopian classic").price(new BigDecimal("12.99")).imageUrl("https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400").quantity(5).rating(new BigDecimal("4.5")).category(books).build(),
            
            // Home & Kitchen (5 products)
            Product.builder().name("Coffee Maker").description("12-cup programmable coffee maker with thermal carafe").price(new BigDecimal("79.99")).imageUrl("https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400").quantity(5).rating(new BigDecimal("4.4")).category(homeKitchen).build(),
            Product.builder().name("Air Fryer").description("5.8 QT digital air fryer with 8 presets").price(new BigDecimal("99.99")).imageUrl("https://images.unsplash.com/photo-1648145378836-7c73e4b3182b?w=400").quantity(5).rating(new BigDecimal("4.6")).category(homeKitchen).build(),
            Product.builder().name("Knife Set").description("15-piece professional kitchen knife set with block").price(new BigDecimal("149.99")).imageUrl("https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400").quantity(5).rating(new BigDecimal("4.5")).category(homeKitchen).build(),
            Product.builder().name("Bed Sheet Set").description("1800 thread count microfiber sheet set, queen size").price(new BigDecimal("49.99")).imageUrl("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400").quantity(5).rating(new BigDecimal("4.3")).category(homeKitchen).build(),
            Product.builder().name("Robot Vacuum").description("Smart robot vacuum with app control and mapping").price(new BigDecimal("299.99")).imageUrl("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400").quantity(5).rating(new BigDecimal("4.7")).category(homeKitchen).build(),
            
            // Sports & Fitness (5 products)
            Product.builder().name("Yoga Mat").description("Extra thick non-slip yoga mat with carrying strap").price(new BigDecimal("29.99")).imageUrl("https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400").quantity(5).rating(new BigDecimal("4.5")).category(sports).build(),
            Product.builder().name("Dumbbell Set").description("Adjustable dumbbell set 5-25 lbs").price(new BigDecimal("199.99")).imageUrl("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400").quantity(5).rating(new BigDecimal("4.6")).category(sports).build(),
            Product.builder().name("Fitness Tracker").description("Waterproof fitness band with heart rate monitor").price(new BigDecimal("79.99")).imageUrl("https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400").quantity(5).rating(new BigDecimal("4.4")).category(sports).build(),
            Product.builder().name("Tennis Racket").description("Professional graphite tennis racket").price(new BigDecimal("149.99")).imageUrl("https://images.unsplash.com/photo-1617083934555-ac7d4c0d0e94?w=400").quantity(5).rating(new BigDecimal("4.5")).category(sports).build(),
            Product.builder().name("Resistance Bands Set").description("5-level resistance bands for home workout").price(new BigDecimal("24.99")).imageUrl("https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400").quantity(5).rating(new BigDecimal("4.3")).category(sports).build()
        );
        productRepository.saveAll(products);
    }
    
    private void initializeUsers() {
        // Create admin user
        User admin = User.builder()
                .firstName("Admin")
                .lastName("User")
                .email("admin@shopzone.com")
                .password(passwordEncoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .build();
        userRepository.save(admin);
        
        // Create regular user
        User user = User.builder()
                .firstName("John")
                .lastName("Doe")
                .email("john@example.com")
                .password(passwordEncoder.encode("password123"))
                .phone("123-456-7890")
                .address("123 Main St")
                .city("New York")
                .state("NY")
                .zipCode("10001")
                .role(User.Role.USER)
                .build();
        userRepository.save(user);
    }
}
