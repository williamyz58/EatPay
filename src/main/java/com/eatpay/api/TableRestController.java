package com.eatpay.api;

import com.eatpay.application.TableController;
import com.eatpay.application.dtos.TableDTO;
import com.eatpay.application.dtos.UserDTO;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RequestMapping("/table")
@RestController
public class TableRestController {
   private TableController tableController;

   public TableRestController(TableController tableController) {
       this.tableController=tableController;
   }

    @PostMapping("")
    public void createTable(@RequestBody TableDTO tableDTO) {
        tableController.createTable(tableDTO);
    }
    //Añade un usuario a una mesa
    @PostMapping("/addUser/{userId}/{restaurantId}/{tableNumber}")
    public UserDTO adduserToTable(@PathVariable int userId, @PathVariable int restaurantId, @PathVariable int tableNumber) {
       return tableController.adduserToTable(userId,restaurantId,tableNumber);
    }
    //Obtiene una mesa
    @GetMapping("/get/{tableId}")
    public TableDTO getTableById(@PathVariable String tableId) {
       return tableController.getTableById(tableId);
    }
    //Obtiene las mesas ocuapdas de un restaurante
    @GetMapping("/get-occupied/{restaurantId}")
    public List<TableDTO> getAllTablesOccupiedByRestaurant(@PathVariable String restaurantId) {
        return tableController.getAllTablesOccupiedByRestaurant(restaurantId);
    }

}
