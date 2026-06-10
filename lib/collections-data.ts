export type CollectionItem = {
  id: string
  name: string
  description: string
  image: string
  items: string
  sortOrder: number
}

type CollectionRow = {
  id: string
  name: string
  description: string
  image_url: string
  item_count_label: string
  sort_order: number
}

export type CollectionInput = {
  id: string
  name: string
  description: string
  image: string
  items: string
  sortOrder: number
}

function getFabricaConfig() {
  const url = process.env.FABRICA_URL
  const serviceRoleKey = process.env.FABRICA_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) {
    throw new Error("Fabrica is not configured. Add FABRICA_URL and FABRICA_SERVICE_ROLE_KEY to Vercel.")
  }

  return {
    url: url.replace(/\/$/, ""),
    serviceRoleKey,
  }
}

export async function getCollections(): Promise<CollectionItem[]> {
  const config = getFabricaConfig()
  const response = await fetch(`${config.url}/rest/v1/collections?select=*&order=sort_order.asc,name.asc`, {
    headers: getFabricaHeaders(config.serviceRoleKey),
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to load collections from Fabrica: ${await response.text()}`)
  }

  const rows = (await response.json()) as CollectionRow[]
  return rows.map(parseCollectionRow)
}

export async function upsertCollection(collection: CollectionInput) {
  const config = getFabricaConfig()
  const response = await fetch(`${config.url}/rest/v1/collections`, {
    method: "POST",
    headers: {
      ...getFabricaHeaders(config.serviceRoleKey),
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify({
      id: collection.id,
      name: collection.name,
      description: collection.description,
      image_url: collection.image,
      item_count_label: collection.items,
      sort_order: collection.sortOrder,
      updated_at: new Date().toISOString(),
    }),
  })

  if (!response.ok) {
    throw new Error(`Failed to save collection: ${await response.text()}`)
  }
}

export async function deleteCollection(id: string) {
  const config = getFabricaConfig()
  const response = await fetch(`${config.url}/rest/v1/collections?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: getFabricaHeaders(config.serviceRoleKey),
  })

  if (!response.ok) {
    throw new Error(`Failed to delete collection: ${await response.text()}`)
  }
}

export async function uploadCollectionImage(file: File, collectionId: string) {
  const config = getFabricaConfig()
  const extension = getFileExtension(file.name)
  const objectPath = `collections/${collectionId}-${Date.now()}${extension}`
  const response = await fetch(`${config.url}/storage/v1/object/pic/${objectPath}`, {
    method: "POST",
    headers: {
      apikey: config.serviceRoleKey,
      Authorization: `Bearer ${config.serviceRoleKey}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true",
    },
    body: file,
  })

  if (!response.ok) {
    throw new Error(`Failed to upload collection image: ${await response.text()}`)
  }

  return `${config.url}/storage/v1/object/public/pic/${objectPath}`
}

function parseCollectionRow(row: CollectionRow): CollectionItem {
  return {
    id: getString(row, "id"),
    name: getString(row, "name"),
    description: getString(row, "description"),
    image: getString(row, "image_url"),
    items: getString(row, "item_count_label"),
    sortOrder: getNumber(row, "sort_order"),
  }
}

function getFabricaHeaders(serviceRoleKey: string) {
  return {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
  }
}

function getFileExtension(fileName: string) {
  const extension = fileName.includes(".") ? fileName.slice(fileName.lastIndexOf(".")) : ""
  return extension.replace(/[^a-zA-Z0-9.]/g, "")
}

function getString(row: Record<string, unknown>, key: string) {
  const value = row[key]

  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Fabrica collections field "${key}" is required.`)
  }

  return value
}

function getNumber(row: Record<string, unknown>, key: string) {
  const value = row[key]

  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Fabrica collections field "${key}" must be a number.`)
  }

  return value
}
