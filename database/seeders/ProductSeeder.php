<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $products = [
            [
                'img' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
                'brand' => 'Nike',
                'title' => 'Nike Air Zoom Pegasus 40',
                'rating' => 4.6,
                'reviews' => 1284,
                'sellPrice' => 12999.00,
                'orders' => '2300',
                'mrp' => '15999',
                'discount' => 19,
                'category' => 'men',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'img' => 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
                'brand' => 'Adidas',
                'title' => 'Adidas Ultraboost Light',
                'rating' => 4.8,
                'reviews' => 972,
                'sellPrice' => 11499.00,
                'orders' => '1800',
                'mrp' => '14999',
                'discount' => 23,
                'category' => 'women',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($products as $product) {
            DB::table('products')->updateOrInsert(
                ['title' => $product['title']],
                $product
            );
        }
    }
}
