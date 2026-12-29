package com.mukesh.inventory_service.controller;



import com.mukesh.inventory_service.dto.OrderRequestDto;
import com.mukesh.inventory_service.dto.ProductDTO;
import com.mukesh.inventory_service.service.ProductService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Slf4j
@RequiredArgsConstructor
@RequestMapping("/products")
public class ProductController {

    private final ProductService productService;


    @GetMapping("/helloProduct")
    public String helloProduct(){
        return "Hello from inventory service";
    }

    @PutMapping("/reduceProduct")
    public ResponseEntity<Double> reduceProduct(@RequestBody OrderRequestDto orderRequest){

        return ResponseEntity.ok(productService.reduceProduct(orderRequest));
    }

    @GetMapping
    public ResponseEntity<List<ProductDTO>> getAllProduct(){
        List<ProductDTO> products = productService.getInventory();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDTO> getProductById(@PathVariable Long id){
        ProductDTO product = productService.getProductById(id);
        return ResponseEntity.ok(product);

    }
}
