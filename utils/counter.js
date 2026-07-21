export const getMostCommon = (docs, itemName) => {
    const counter = {}
    let maxItem = null
    let maxCount = 0

    for (const doc of docs) {
        const key = doc[itemName]
        if (!key || key === null || undefined) continue
        
        counter[key] = (counter[key] || 0) + 1
        if (maxCount < counter[key]) {
            maxItem = key
            maxCount = counter[key]
        }
    }
    return {maxItem, maxCount}

}