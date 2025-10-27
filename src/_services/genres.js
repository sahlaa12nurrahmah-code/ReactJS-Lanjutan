import API from "../_api"

export const getGenres = async () => {
  const { data } = await API.get("/genres")
  return Array.isArray(data.data) ? data.data : []   // <- tambah fallback array kosong
}

export const createGenre = async (data) => {
  try {
    const response = await API.post("/genres", data)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}