package com.eatpay.api;

import com.eatpay.application.MenuController;
import com.eatpay.application.dtos.MenuDTO;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RequestMapping("/menu")
@RestController
public class MenuRestController {
   private MenuController menuController;

   public MenuRestController(MenuController menuController) {
       this.menuController=menuController;
   }

    @PostMapping("")
    public void createMenu(@RequestBody MenuDTO menuDTO) {
        menuController.createMenu(menuDTO);
    }

}
