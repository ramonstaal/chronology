export type RelationshipType = 'father' | 'mother' | 'spouse' | 'child' | 'sibling' | 'other'

export interface Relationship {
  id: number
  timeline_id: string  // UUID of the person
  parent_id: string    // UUID of the parent/related person
  type: RelationshipType
  created_at?: string
  updated_at?: string
}

export interface TimelineWithRelationships {
  id: string
  title: string
  type: 'person' | 'event'
  // Parent relationships (this person's parents)
  parents?: {
    father?: Relationship
    mother?: Relationship
  }
  // Child relationships (this person's children)
  children?: Relationship[]
  // Other relationships
  relationships?: Relationship[]
}

