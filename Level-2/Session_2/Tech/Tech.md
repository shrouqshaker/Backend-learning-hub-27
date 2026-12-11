# NestJS Session 1 — Overview & Technical Hands-on

> Complete `prerequisite.md` first. Keep your `nestjs-session` project open and run it using `npm run start:dev`.

This document combines the technical overview and the code walkthrough. The **Overview** sections explain the concepts, while the **Hands-on** sections contain the code we build together.

---

# Part 1 — Overview

## 1. What is NestJS?

NestJS is a Node.js framework for building server-side applications. It is built with TypeScript, supports JavaScript, and provides a structured architecture for organizing backend applications.

NestJS uses Express by default under the hood, and it can also be configured to use Fastify.

### Express vs NestJS

| Express | NestJS |
|---|---|
| Minimal structure | Provides a defined architecture |
| Organization is mostly manual | Organizes features using modules |
| Dependency management is often manual | Built-in Dependency Injection |
| Flexible | Structured and convention-based |
| Suitable for small apps and flexible APIs | Helpful for maintainable and scalable applications |

NestJS does not replace the HTTP concepts you learned in Express. It provides a structure and tools to organize them.

## 2. NestJS Architecture

NestJS mainly organizes an application using:

- **Modules:** Group related application features and their building blocks.
- **Controllers:** Receive HTTP requests, extract request data, and delegate work.
- **Providers / Services:** Hold reusable logic and operations; Nest can inject them where needed.

Typical request flow:

```text
HTTP Request
    ↓
Controller
    ↓
Service
    ↓
Controller
    ↓
HTTP Response
```

### Separation of Concerns

Each layer has a responsibility:

- **Controller (HTTP layer):** Routes, request parameters, request body, and calling the appropriate service method.
- **Service (logic layer):** Application logic, working with data, and operations such as creating, finding, updating, and deleting records.
- **Module:** Registers and groups the controller and providers for a feature.

This separation keeps the code organized instead of putting every operation inside a single route handler.

## 3. Decorators

Decorators are annotations written with `@` that attach metadata to classes, methods, or parameters. NestJS uses this metadata to understand how your application is organized and how requests should be handled.

### Class Decorators

- `@Module()` — defines a module and its components.
- `@Controller()` — marks a class as a controller and can define its route prefix.
- `@Injectable()` — marks a class as available for Nest's dependency-injection system.

### Method Decorators

- `@Get()` — handles GET requests.
- `@Post()` — handles POST requests.
- `@Put()` — handles PUT requests.
- `@Delete()` — handles DELETE requests.

### Parameter Decorators

- `@Param()` — extracts route parameters.
- `@Query()` — extracts query-string parameters.
- `@Body()` — extracts the request body.

## 4. Modules

A module groups related components. Every Nest application has a root module, usually `AppModule`.

The main module properties:

- `imports`: other modules this module needs.
- `controllers`: controllers that belong to this module.
- `providers`: services and other providers managed by Nest.
- `exports`: providers that this module makes available to modules that import it.

A feature module (such as `ProductsModule`) keeps its feature-related controller and service together.

## 5. Controllers & Routing

A controller handles incoming requests and delegates the actual work to a service.

The route is formed from the controller prefix and the route decorator:

```ts
@Controller('products')
export class ProductsController {
  @Get('all')
  getProducts() {
    // Handles GET /products/all
  }
}
```

HTTP methods commonly used in CRUD:

| HTTP Method | Purpose | Example |
|---|---|---|
| GET | Read data | Get all products or one product |
| POST | Create data | Create a product |
| PUT | Update a resource | Update a product |
| DELETE | Remove a resource | Delete a product |

## 6. Route Params, Query Params & Body

These decorators extract different parts of an incoming request.

### Route Parameters — `@Param()`

Used when the value is part of the route path.

Example:

```http
GET /products/5
```

```ts
@Param('id') id: string
```

The value of `id` is `"5"` (a string).

### Query Parameters — `@Query()`

Used for optional information often needed for searching, filtering, sorting, or pagination.

Example:

```http
GET /products/search?title=book
```

```ts
@Query('title') title: string
```

The value of `title` is `"book"`.

### Request Body — `@Body()`

Used to extract data sent in the request body, commonly with POST and PUT.

Example request:

```http
POST /products
Content-Type: application/json
```

```json
{
  "title": "Book",
  "price": 100
}
```

```ts
@Body() body: CreateProductDto
```

## 7. Providers & Services

A provider is a class that Nest can manage and inject. Services are a common kind of provider.

Services are commonly responsible for:

- Working with data.
- Implementing application logic.
- Finding, creating, updating, and deleting records.
- Reusing logic across different parts of the application.

## 8. Dependency Injection (DI) & IoC

### Dependency Injection

A class receives the objects it needs from an external source instead of creating those dependencies itself.

Instead of manually doing:

```ts
class ProductsController {
  private productsService = new ProductsService();
}
```

Nest can provide the service through the constructor:

```ts
constructor(private readonly productsService: ProductsService) {}
```

### Inversion of Control (IoC)

IoC is the principle of transferring control of certain responsibilities—such as creating and managing dependencies—from application code to an external framework or container.

Nest's IoC container manages providers and injects them where needed.

### Why use DI?

- Reduces tight coupling between classes.
- Makes it easier to replace implementations.
- Makes unit testing easier because dependencies can be replaced with mocks.
- Centralizes dependency management.

DI is a way of implementing IoC; IoC is the broader principle.

## 9. DTOs

DTO stands for **Data Transfer Object**. A DTO describes the shape of data that an application expects to receive or transfer.

In this session, we use DTO classes to describe the body of create and update requests.

- `CreateProductDto`: describes the data needed to create a product.
- `UpdateProductDto`: describes the data accepted when updating a product.

DTOs help keep the expected request data explicit and organized. Validation decorators can be added later/alongside DTOs when validation is covered.

## 10. Exceptions

Nest provides built-in HTTP exceptions. For example:

- `NotFoundException` — resource was not found; HTTP 404.
- `BadRequestException` — request data is invalid; HTTP 400.
- `UnauthorizedException` — authentication is required or failed; HTTP 401.
- `ForbiddenException` — the requester is not allowed to perform the operation; HTTP 403.

Throwing a Nest HTTP exception lets Nest handle the HTTP error response.

## 11. Nest CLI

The Nest CLI helps create a project and generate building blocks.

```bash
# Create a project
nest new project-name

# Generate building blocks
nest g module products
nest g controller products --no-spec
nest g service products --no-spec

# Generate a resource scaffold (generates several files)
nest g resource products

# Run in development mode (watch for changes)
npm run start:dev
```

Common short aliases:

```bash
nest g mo products
nest g co products
nest g s products
```

---

# Part 2 — Technical Hands-on: Products API

We will build a simple in-memory Products API. The data is stored in an array for now; it will not persist after the server restarts.

## 1. Project Structure

After generating the Products feature, the relevant structure should look like this:

```text
src/
├── app.module.ts
├── app.controller.ts
├── app.service.ts
├── main.ts
└── products/
    ├── products.module.ts
    ├── products.controller.ts
    ├── products.service.ts
    └── DTOs/
        ├── create-product-dto.ts
        └── Update-producr-dto.ts
```

> File and folder names should match the imports in your project. Consider using consistent lowercase names such as `dtos/create-product.dto.ts` and `dtos/update-product.dto.ts` when creating your own files.

## 2. AppModule

The root module imports feature modules to connect them to the application.

`src/app.module.ts`

```ts
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [ProductsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

- `imports`: includes `ProductsModule` in the root application.
- `controllers`: registers the root controller.
- `providers`: registers the root service.

The CLI usually adds the generated feature module to `AppModule` automatically.

## 3. AppController & AppService

These are the default root controller and service created by Nest CLI. They provide the default route and are separate from the Products feature.

`src/app.controller.ts`

```ts
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
```

The controller handles `GET /` and delegates to `AppService`.

## 4. Generate the Products Feature

Run these commands from the project root:

```bash
nest g module products
nest g controller products --no-spec
nest g service products --no-spec
```

The CLI creates the module, controller, and service, and registers the controller and service in the feature module.

## 5. Create DTOs

### Create Product DTO

Create the DTO file used by the create endpoint. It describes the expected request body.

`src/products/DTOs/create-product-dto.ts`

```ts
export class CreateProductDTO {
  title: string;
  price: number;
}
```

### Update Product DTO

`src/products/DTOs/Update-producr-dto.ts`

```ts
export class UpdateProduct {
  title?: string;
  price?: number;
}
```

The `?` means the property is optional. This DTO allows the caller to provide the fields they want to update.

> These DTOs describe the expected data shape. At this stage, they do not perform runtime validation by themselves.

## 6. ProductsService

The service contains the products array and the operations that work on it.

`src/products/products.service.ts`

```ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateProduct } from './DTOs/Update-producr-dto.js';
import { CreateProductDTO } from './DTOs/create-product-dto.js';

type productsType = {
  id: number;
  title: string;
  price: number;
};

@Injectable()
export class ProductsService {
  private products: productsType[] = [
    { id: 1, title: 'book', price: 100 },
    { id: 2, title: 'pen', price: 30 },
    { id: 3, title: 'laptop', price: 500 },
  ];

  // Create Product
  Create({ title, price }: CreateProductDTO) {
    const newProduct: productsType = {
      id: this.products.length + 1,
      title,
      price,
    };

    this.products.push(newProduct);
    return newProduct;
  }

  // Get All Products
  getProds() {
    return this.products;
  }

  // Get Product By ID
  getProd(id: string) {
    const product = this.products.find((p) => p.id === parseInt(id));

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // Search Product By Title
  Search(title: string) {
    return this.products.filter((p) =>
      p.title.toLowerCase().includes(title.toLowerCase()),
    );
  }

  // Update Product
  Update(id: string, updateProductDto: UpdateProduct) {
    const product = this.products.find((p) => p.id === parseInt(id));

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // Update logic will be implemented in the exercise.
    console.log(updateProductDto);
    return { message: 'product updated' };
  }

  // Delete Product
  Delete(id: string) {
    const product = this.products.find((p) => p.id === parseInt(id));

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    // Delete logic will be implemented in the exercise.
    return { message: 'product Deleted' };
  }
}
```

### What belongs in the Service?

- The products array is stored in the service.
- Create, read, search, update, and delete operations are implemented here.
- `NotFoundException` is thrown if a requested product does not exist.
- The controller should call these methods rather than implement the data logic itself.

## 7. ProductsController

The controller maps HTTP requests to service methods.

`src/products/products.controller.ts`

```ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';

import { ProductsService } from './products.service.js';
import { CreateProductDTO } from './DTOs/create-product-dto.js';
import { UpdateProduct } from './DTOs/Update-producr-dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // Create Product
  @Post('/api/createProduct')
  CreateProduct(@Body() body: CreateProductDTO) {
    return this.productsService.Create(body);
  }

  // Get All Products
  @Get('/api/Products')
  getProducts() {
    return this.productsService.getProds();
  }

  // Get Product By ID
  @Get('/api/Product/:id')
  getProduct(@Param('id') id: string) {
    return this.productsService.getProd(id);
  }

  // Search Product By Title
  @Get('api/SearchProduct')
  SearchProduct(@Query('title') title: string) {
    return this.productsService.Search(title);
  }

  // Update Product
  @Put('/api/UpdateProduct/:id')
  UpdateProduct(
    @Param('id') id: string,
    @Body() body: UpdateProduct,
  ) {
    return this.productsService.Update(id, body);
  }

  // Delete Product
  @Delete('/api/DeleteProduct/:id')
  DeleteProduct(@Param('id') id: string) {
    return this.productsService.Delete(id);
  }
}
```

### Controller responsibilities

The controller:

- Defines the routes.
- Extracts data using `@Body()`, `@Param()`, and `@Query()`.
- Calls the relevant method in `ProductsService`.
- Returns the result from the service.

It does not create a service manually using `new ProductsService()`. Nest injects it through the constructor.

## 8. ProductsModule

`src/products/products.module.ts`

```ts
import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
```

- `controllers`: registers `ProductsController`.
- `providers`: registers `ProductsService` with Nest's dependency-injection system.

## 9. Routes to Test

Because the controller prefix is `products`, these are the resulting routes:

| Method | URL | Purpose |
|---|---|---|
| POST | `http://localhost:3000/products/api/createProduct` | Create product |
| GET | `http://localhost:3000/products/api/Products` | Get all products |
| GET | `http://localhost:3000/products/api/Product/1` | Get product by ID |
| GET | `http://localhost:3000/products/api/SearchProduct?title=book` | Search by title |
| PUT | `http://localhost:3000/products/api/UpdateProduct/1` | Update product |
| DELETE | `http://localhost:3000/products/api/DeleteProduct/1` | Delete product |

### Create Product — POST

```http
POST http://localhost:3000/products/api/createProduct
Content-Type: application/json
```

```json
{
  "title": "phone",
  "price": 250
}
```

### Get All Products — GET

```http
GET http://localhost:3000/products/api/Products
```

### Get Product by ID — GET

```http
GET http://localhost:3000/products/api/Product/1
```

Try an ID that does not exist to see the `NotFoundException`.

### Search by Title — GET

```http
GET http://localhost:3000/products/api/SearchProduct?title=bo
```

The service uses `filter()` and `includes()` to return products whose titles contain the search text. The search is case-insensitive.

### Update Product — PUT

```http
PUT http://localhost:3000/products/api/UpdateProduct/1
Content-Type: application/json
```

```json
{
  "title": "Updated Book",
  "price": 120
}
```

The current implementation checks that the product exists and logs the DTO; completing the actual update is an exercise.

### Delete Product — DELETE

```http
DELETE http://localhost:3000/products/api/DeleteProduct/1
```

The current implementation checks that the product exists and returns a message; completing the actual removal is an exercise.

---
