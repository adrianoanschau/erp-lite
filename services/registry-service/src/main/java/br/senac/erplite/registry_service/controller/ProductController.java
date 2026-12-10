package br.senac.erplite.registry_service.controller;

import br.senac.erplite.registry_service.model.Product;
import br.senac.erplite.registry_service.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import br.senac.erplite.registry_service.dto.ItemsResponse;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    @Operation(summary = "List all products")
    public ItemsResponse<Product> findAll() {
      return new ItemsResponse<>(productService.findAll());
    }
}