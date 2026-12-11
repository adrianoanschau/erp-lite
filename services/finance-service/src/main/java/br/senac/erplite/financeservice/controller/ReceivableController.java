
package br.senac.erplite.financeservice.controller;

import br.senac.erplite.financeservice.service.ReceivableService;
import br.senac.erplite.financeservice.dto.response.ReceivableListResponse;
import br.senac.erplite.financeservice.model.Receivable;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/receivables")
public class ReceivableController {

    private final ReceivableService receivableService;

    public ReceivableController(ReceivableService receivableService) {
        this.receivableService = receivableService;
    }
     @GetMapping
     public ResponseEntity<ReceivableListResponse> findAll() {
        return ResponseEntity.ok(
           new ReceivableListResponse(receivableService.findAll())
      );
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<Receivable> pay(@PathVariable String id) {
        return ResponseEntity.ok(receivableService.pay(id));
    }
}
