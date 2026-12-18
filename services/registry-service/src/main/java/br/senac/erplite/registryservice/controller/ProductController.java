package br.senac.erplite.registryservice.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.senac.erplite.registryservice.dto.ItemsResponse;
import br.senac.erplite.registryservice.model.Product;
import br.senac.erplite.registryservice.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@RestController
@RequestMapping("/products")
public class ProductController {
	private final ProductService productService;

	public ProductController(ProductService productService) {
		this.productService = productService;
	}

	@Operation(summary = "Lista os produtos")
	@ApiResponse(responseCode = "200", description = "Produtos")
	@GetMapping
	public ItemsResponse<Product> findAll() {
		return new ItemsResponse<>(productService.findAll());
	}
}
