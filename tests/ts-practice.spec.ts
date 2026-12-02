import { test, expect } from '@playwright/test';
import { Product } from '../models/product';

function add(num1: number, num2: number): number{
    return num1+num2;
}

test('Sample', async() => {
    expect(add(2,3)).toBe(5);
})

test('Sample2', async({}) => {
    const products: string[] = [];
    products.push('Pliers');
    products.push('Tape');

    expect(products).toEqual(['Pliers', 'Tape']);
})

function getBigNumbers(nums: number[]): number[]{
    const result : number[] = [];
    for(const num of nums){
        if(num > 5) {  
            result.push(num);
        }
    }
    return result;
}

test('sample3', async({}) => {
    expect(getBigNumbers([3,8,1,10])).toEqual([8,10]);
})

function cheapProds(prods: Product[]): string[]{
    const output: string[] = [];
    for(const prod of prods){
        if(prod.isCheap()){
            output.push(prod.name);
        }
    }
    return output;
}

test('sample5', async({}) => {
    const p1 = new Product('pliers', 1);
    const p2 = new Product('tape', 12);
    const p3 = new Product('drill', 2);
    
    expect(cheapProds([p1, p2, p3])).toEqual(['pliers', 'drill']);
})

