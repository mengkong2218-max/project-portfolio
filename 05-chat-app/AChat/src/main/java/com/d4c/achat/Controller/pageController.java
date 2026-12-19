package com.d4c.achat.Controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class pageController {
    @GetMapping("/")
    public String homePage() {
        return "redirect:/HTML/index.html";
    }
}
