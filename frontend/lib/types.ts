export interface Flow {
    id: string
    name: string
    isActive: boolean
    triggerType: 'KEYWORD' | 'INTENT' | 'ALL'
    keywords: string[]
    responseMessage: string
    createdAt: string
    updatedAt: string
}
