package com.eatpay.api;

import com.eatpay.application.CategoryController;
import com.eatpay.application.dtos.CategoryDTO;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RequestMapping("/category")
@RestController
public class CategoryRestController {
   private CategoryController categoryController;

   public CategoryRestController(CategoryController categoryController) {
       this.categoryController=categoryController;
   }

    @PostMapping("")
    public void createCategory(@RequestBody CategoryDTO categoryDTO) {
        categoryController.createCategory(categoryDTO);
    }

}
