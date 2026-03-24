/**
 * Shared helpers for JSONB CRUD on the `website` table.
 *
 * Every section is one row: { page, slug, title, sort_order, is_visible, data: JSONB }
 * All content lives inside `data`. These helpers abstract the read/update pattern.
 */

/**
 * Fetch a single website row by page + slug.
 * Returns { row, error }.
 */
export async function fetchSectionData(supabase, page, slug) {
  const { data, error } = await supabase
    .from('website')
    .select('*')
    .eq('page', page)
    .eq('slug', slug)
    .single()
  return { row: data, error }
}

/**
 * Update the `data` JSONB column for a website row.
 * Returns { error }.
 */
export async function updateSectionData(supabase, page, slug, newData) {
  const { error } = await supabase
    .from('website')
    .update({ data: newData })
    .eq('page', page)
    .eq('slug', slug)
  return { error }
}

/**
 * Add an item to an array, auto-generating a UUID id.
 * Returns the new array (does NOT mutate the original).
 */
export function addItem(array, item) {
  return [...array, { id: crypto.randomUUID(), ...item }]
}

/**
 * Update an item in an array by id.
 * Returns the new array.
 */
export function updateItem(array, id, updates) {
  return array.map((item) => (item.id === id ? { ...item, ...updates } : item))
}

/**
 * Remove an item from an array by id.
 * Returns the new array.
 */
export function removeItem(array, id) {
  return array.filter((item) => item.id !== id)
}

/**
 * Reorder items in an array (move fromIdx to toIdx).
 * Returns the new array.
 */
export function reorderItems(array, fromIdx, toIdx) {
  const result = [...array]
  const [removed] = result.splice(fromIdx, 1)
  result.splice(toIdx, 0, removed)
  return result
}
