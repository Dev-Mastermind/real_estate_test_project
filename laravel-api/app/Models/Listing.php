<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Listing extends Model
{
    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'listings';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'city',
        'price',
        'bedrooms',
        'agentId',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2',
        'bedrooms' => 'integer',
        'agentId' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Accessor to format city with proper capitalization
     *
     * @param string $value
     * @return string
     */
    public function getCityAttribute($value)
    {
        return ucwords(strtolower($value));
    }

    /**
     * Mutator to store city in lowercase
     *
     * @param string $value
     * @return void
     */
    public function setCityAttribute($value)
    {
        $this->attributes['city'] = strtolower($value);
    }

    /**
     * Accessor to format price with proper formatting
     *
     * @param float $value
     * @return string
     */
    public function getPriceAttribute($value)
    {
        return number_format($value, 2);
    }

    /**
     * Scope to get listings by agent
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param int $agentId
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByAgent($query, $agentId)
    {
        return $query->where('agentId', $agentId);
    }

    /**
     * Scope to get listings above a certain price
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param float $price
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeAbovePrice($query, $price)
    {
        return $query->where('price', '>', $price);
    }

    /**
     * Scope to get listings by city
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $city
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByCity($query, $city)
    {
        return $query->where('city', 'like', '%' . strtolower($city) . '%');
    }
}
