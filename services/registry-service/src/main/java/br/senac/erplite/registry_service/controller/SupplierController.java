package br.senac.erplite.registry_service.controller;

import br.senac.erplite.registry_service.model.Supplier;
import br.senac.erplite.registry_service.service.SupplierService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import br.senac.erplite.registry_service.dto.ItemsResponse;

import java.util.List;

@RestController
@RequestMapping("/suppliers")
public class SupplierController {

    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @GetMapping
    @Operation(summary = "List all suppliers")
    public ItemsResponse<Supplier> findAll() {
      return new ItemsResponse<>(supplierService.findAll());
    }
}
