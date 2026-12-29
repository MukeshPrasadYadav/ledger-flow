package com.mukesh.inventory_service.service;


import com.mukesh.inventory_service.dto.OrdeRequestItemDto;
import com.mukesh.inventory_service.dto.OrderRequestDto;
import com.mukesh.inventory_service.dto.ProductDTO;
import com.mukesh.inventory_service.entity.Product;
import com.mukesh.inventory_service.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Slf4j
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final ModelMapper modelMapper;

    public List<ProductDTO> getInventory(){
        log.info("Fetching all product from inventory");
        List<Product> products = productRepository.findAll();

        return products.stream().map(
                product -> new ProductDTO(
                        product.getId(),
                        product.getName(),
                        product.getPrice(),
                        product.getStock()
                )
        ).toList();

    }

    @Transactional
    public Double reduceProduct(OrderRequestDto request){
        log.info("reducing product ");
        double totalPrice = 0.0;

        for(OrdeRequestItemDto itemRequest : request.orders()){
            Long id = itemRequest.productId();

            Product product = productRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("No product found"));

            if(product.getStock() < itemRequest.quantity()){
                throw  new RuntimeException("Quantity is not enough requested quantity "+itemRequest.quantity() + " and available quantity "+product.getStock());
            }

            product.setStock(product.getStock() - itemRequest.quantity());
            totalPrice += product.getPrice()* itemRequest.quantity();
            productRepository.save(product);
        }
        return totalPrice;
    }

    public ProductDTO getProductById(Long id){
        log.info("Fetching product with product id: "+id);

        Optional<Product> product = productRepository.findById(id);
        return product.map(product1 -> new ProductDTO(product.get().getId(), product.get().getName(),product.get().getPrice(),product.get().getStock()))
                .orElseThrow(()-> new RuntimeException("No product found with id:  "+id));
    }

}
