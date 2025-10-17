package com.example.demo.service;

import com.example.demo.model.Product;
import com.example.demo.repo.productRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class productService {

    @Autowired
    private productRepo repo;


    public List<Product> getAllProducts(){
        return repo.findAll();
    }

    public Product getProduct(int id) {
        return repo.findById(id).orElse(null);// we can use either optional<> or orElse()
    }

    public Product addProduct(Product product, MultipartFile imageFile) throws IOException {
        // we need to convert the image in the bytes format (bytes[])
        // also we need the name and type of the image
        product.setImageName(imageFile.getOriginalFilename());
        product.setImageType(imageFile.getContentType());
        product.setImageDate(imageFile.getBytes());
        return repo.save(product);
    }


    public Product updateProduct(int id, Product product, MultipartFile imageFile) throws IOException{
        product.setImageName(imageFile.getOriginalFilename());
        product.setImageDate(imageFile.getBytes());
        product.setImageType(imageFile.getContentType());
        return repo.save(product);
    }

    public void deleteProduct(int id) {
        repo.deleteById(id);
    }

    public List<Product> searchProduct(String keyword) {
        return repo.searchProduct(keyword);
    }
}
