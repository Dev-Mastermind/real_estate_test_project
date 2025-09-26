<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Listing;

class ListingController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        try {
            // Fetch all listings using Eloquent Model
            $listings = Listing::orderBy('created_at', 'desc')->get();
            
            // Transform the data to include the source field
            $transformedListings = $listings->map(function ($listing) {
                return [
                    'id' => $listing->id,
                    'title' => $listing->title,
                    'city' => $listing->city, // Already formatted by accessor
                    'price' => $listing->price, // Already formatted by accessor
                    'bedrooms' => $listing->bedrooms,
                    'agentId' => $listing->agentId,
                    'created_at' => $listing->created_at,
                    'updated_at' => $listing->updated_at,
                    'source' => 'laravel'
                ];
            });
            
            return response()->json($transformedListings);
        } catch (\Exception $e) {
            return response()->json([
                'error' => true,
                'message' => 'Failed to fetch listings'
            ], 500);
        }
    }

    /**
     * Display the specified listing.
     *
     * @param int $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function show($id)
    {
        try {
            $listing = Listing::findOrFail($id);
            
            return response()->json([
                'id' => $listing->id,
                'title' => $listing->title,
                'city' => $listing->city,
                'price' => $listing->price,
                'bedrooms' => $listing->bedrooms,
                'agentId' => $listing->agentId,
                'created_at' => $listing->created_at,
                'updated_at' => $listing->updated_at,
                'source' => 'laravel'
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'error' => true,
                'message' => 'Listing not found'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'error' => true,
                'message' => 'Failed to fetch listing'
            ], 500);
        }
    }

    /**
     * Store a newly created listing.
     *
     * @param \Illuminate\Http\Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        try {
            // Validate the request
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'city' => 'required|string|max:100',
                'price' => 'required|numeric|min:0',
                'bedrooms' => 'required|integer|min:1',
                'agentId' => 'required|integer|min:1',
            ]);

            // Create the listing using Eloquent
            $listing = Listing::create($validated);
            
            return response()->json([
                'id' => $listing->id,
                'title' => $listing->title,
                'city' => $listing->city,
                'price' => $listing->price,
                'bedrooms' => $listing->bedrooms,
                'agentId' => $listing->agentId,
                'created_at' => $listing->created_at,
                'updated_at' => $listing->updated_at,
                'source' => 'laravel'
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'error' => true,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'error' => true,
                'message' => 'Failed to create listing'
            ], 500);
        }
    }

    /**
     * Update the specified listing.
     *
     * @param \Illuminate\Http\Request $request
     * @param int $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, $id)
    {
        try {
            // Validate the request
            $validated = $request->validate([
                'title' => 'sometimes|string|max:255',
                'city' => 'sometimes|string|max:100',
                'price' => 'sometimes|numeric|min:0',
                'bedrooms' => 'sometimes|integer|min:1',
                'agentId' => 'sometimes|integer|min:1',
            ]);

            // Find and update the listing
            $listing = Listing::findOrFail($id);
            $listing->update($validated);
            
            return response()->json([
                'id' => $listing->id,
                'title' => $listing->title,
                'city' => $listing->city,
                'price' => $listing->price,
                'bedrooms' => $listing->bedrooms,
                'agentId' => $listing->agentId,
                'created_at' => $listing->created_at,
                'updated_at' => $listing->updated_at,
                'source' => 'laravel'
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'error' => true,
                'message' => 'Listing not found'
            ], 404);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'error' => true,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'error' => true,
                'message' => 'Failed to update listing'
            ], 500);
        }
    }

    /**
     * Remove the specified listing.
     *
     * @param int $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy($id)
    {
        try {
            $listing = Listing::findOrFail($id);
            $listing->delete();
            
            return response()->json([
                'message' => 'Listing deleted successfully',
                'source' => 'laravel'
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'error' => true,
                'message' => 'Listing not found'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'error' => true,
                'message' => 'Failed to delete listing'
            ], 500);
        }
    }
}