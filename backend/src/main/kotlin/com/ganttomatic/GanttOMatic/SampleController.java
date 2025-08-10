package com.ganttomatic.GanttOMatic;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/example")
public class SampleController {
    @GetMapping("foo")
    public String foo() {
        return "Hello World!";
    }
}
