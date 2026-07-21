export const cleanEmptyValues = (data) => {
    return Object.fromEntries(
        Object.entries(data).filter(
            ([_, value]) => value !== undefined || null
        )
    )
}