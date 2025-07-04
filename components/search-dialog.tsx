"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Mic, SearchIcon } from "lucide-react"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [isListening, setIsListening] = useState(false)

  const handleVoiceSearch = () => {
    // In a real app, you would implement the Web Speech API here
    setIsListening(!isListening)
    if (!isListening) {
      setTimeout(() => {
        setQuery("voice search example")
        setIsListening(false)
      }, 2000)
    } else {
      setQuery("")
    }
  }

  // Mock search results
  const searchResults = query
    ? [
        { id: 1, name: "Wireless Earbuds", category: "Audio" },
        { id: 2, name: "Smart Watch Ultra", category: "Wearables" },
        { id: 3, name: "Bluetooth Speaker", category: "Audio" },
      ]
    : []

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Search Products</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products..."
            className="pl-10 pr-10"
            autoFocus
          />
          <button
            onClick={handleVoiceSearch}
            className={`absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 ${
              isListening ? "text-primary animate-pulse" : "text-muted-foreground"
            }`}
          >
            <Mic className="h-5 w-5" />
          </button>
        </div>

        <AnimatePresence>
          {query && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4"
            >
              <h3 className="text-sm font-medium mb-2">Search Results</h3>
              {searchResults.length > 0 ? (
                <ul className="space-y-2">
                  {searchResults.map((result) => (
                    <motion.li
                      key={result.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * result.id }}
                      className="p-3 rounded-md hover:bg-muted cursor-pointer"
                      onClick={() => onOpenChange(false)}
                    >
                      <div className="font-medium">{result.name}</div>
                      <div className="text-sm text-muted-foreground">{result.category}</div>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No results found for "{query}"</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!query && (
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {["Earbuds", "Smart Watch", "Speakers", "Tablets", "Chargers"].map((term) => (
                <div
                  key={term}
                  className="px-3 py-1 bg-muted rounded-full text-sm cursor-pointer hover:bg-muted/80"
                  onClick={() => setQuery(term)}
                >
                  {term}
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
