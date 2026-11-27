package com.eatpay.application.dtos;

import com.eatpay.domain.Plate;

public class PlateOrderDTO {
    private String id;
    private PlateDTO plate;
    private String qty;
    private String item_price;


    public PlateOrderDTO() {
    }

    public PlateOrderDTO(Plate plate) {

    }

    public PlateOrderDTO(String id, PlateDTO plateDTO, String qty,String item_price) {
        this.id=id;
        this.plate=plateDTO;
        this.qty=qty;
        this.item_price=item_price;
    }



    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public PlateDTO getPlate() {
        return plate;
    }

    public void setPlate(PlateDTO plate) {
        this.plate = plate;
    }

    public String getQty() {
        return qty;
    }

    public void setQty(String qty) {
        this.qty = qty;
    }

    public String getItem_price() {
        return item_price;
    }

    public void setItem_price(String item_price) {
        this.item_price = item_price;
    }
}
