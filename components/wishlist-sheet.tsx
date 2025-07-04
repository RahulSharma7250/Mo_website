"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"
import { useStore } from "@/lib/store"

interface WishlistSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function WishlistSheet({ open, onOpenChange }: WishlistSheetProps) {
  const { wishlistItems, removeFromWishlist, addToCart } = useStore()

  const handleAddToCart = (product: any) => {
    addToCart(product)
    removeFromWishlist(product.id)
  }

  if (wishlistItems.length === 0) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-md flex flex-col">
          <SheetHeader>
            <SheetTitle>Your Wishlist</SheetTitle>
          </SheetHeader>

          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <Heart className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Your wishlist is empty</h3>
            <p className="text-muted-foreground mb-6">Save items you love for later</p>
            <Button onClick={() => onOpenChange(false)} asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle>Your Wishlist ({wishlistItems.length} items)</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-auto py-4">
          <AnimatePresence initial={false}>
            {wishlistItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 py-4 border-b"
              >
                <div className="relative h-20 w-20 rounded-md overflow-hidden flex-shrink-0">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>

                <div className="flex-1">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">${item.price.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground mb-3">{item.category}</p>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => handleAddToCart(item)}>
                      <ShoppingCart className="h-3 w-3 mr-1" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => removeFromWishlist(item.id)}>
                      <Trash2 className="h-3 w-3" />
                      <span className="sr-only">Remove</span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="border-t pt-4">
          <Button className="w-full" onClick={() => onOpenChange(false)} asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
