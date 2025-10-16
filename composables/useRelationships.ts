import type { Relationship, RelationshipType } from '~/types/relationship'

export const useRelationships = () => {
  const supabase = useSupabaseClient()

  /**
   * Get all relationships for a timeline entry
   */
  const getRelationships = async (timelineId: string): Promise<Relationship[]> => {
    const { data, error } = await supabase
      .from('relationships')
      .select('*')
      .eq('timeline_id', timelineId)

    if (error) {
      console.error('Error fetching relationships:', error)
      return []
    }

    return data || []
  }

  /**
   * Get parents for a person
   */
  const getParents = async (timelineId: string): Promise<{ father?: Relationship; mother?: Relationship }> => {
    const { data, error } = await supabase
      .from('relationships')
      .select('*')
      .eq('timeline_id', timelineId)
      .in('type', ['father', 'mother'])

    if (error) {
      console.error('Error fetching parents:', error)
      return {}
    }

    const father = data?.find(r => r.type === 'father')
    const mother = data?.find(r => r.type === 'mother')

    return { father, mother }
  }

  /**
   * Get children for a person
   */
  const getChildren = async (parentId: string): Promise<Relationship[]> => {
    const { data, error } = await supabase
      .from('relationships')
      .select('*')
      .eq('parent_id', parentId)
      .in('type', ['father', 'mother'])

    if (error) {
      console.error('Error fetching children:', error)
      return []
    }

    return data || []
  }

  /**
   * Add a relationship
   */
  const addRelationship = async (
    timelineId: string,
    parentId: string,
    type: RelationshipType
  ): Promise<Relationship | null> => {
    const { data, error } = await supabase
      .from('relationships')
      .insert({
        timeline_id: timelineId,
        parent_id: parentId,
        type: type
      })
      .select()
      .single()

    if (error) {
      console.error('Error adding relationship:', error)
      throw error
    }

    return data
  }

  /**
   * Update a relationship
   */
  const updateRelationship = async (
    relationshipId: number,
    updates: Partial<Omit<Relationship, 'id' | 'created_at' | 'updated_at'>>
  ): Promise<Relationship | null> => {
    const { data, error } = await supabase
      .from('relationships')
      .update(updates)
      .eq('id', relationshipId)
      .select()
      .single()

    if (error) {
      console.error('Error updating relationship:', error)
      throw error
    }

    return data
  }

  /**
   * Delete a relationship
   */
  const deleteRelationship = async (relationshipId: number): Promise<boolean> => {
    const { error } = await supabase
      .from('relationships')
      .delete()
      .eq('id', relationshipId)

    if (error) {
      console.error('Error deleting relationship:', error)
      return false
    }

    return true
  }

  /**
   * Delete all relationships for a timeline entry
   */
  const deleteAllRelationships = async (timelineId: string): Promise<boolean> => {
    const { error } = await supabase
      .from('relationships')
      .delete()
      .eq('timeline_id', timelineId)

    if (error) {
      console.error('Error deleting all relationships:', error)
      return false
    }

    return true
  }

  /**
   * Set parents for a person (replaces existing parent relationships)
   */
  const setParents = async (
    timelineId: string,
    fatherId?: string,
    motherId?: string
  ): Promise<boolean> => {
    try {
      // First, delete existing parent relationships
      await supabase
        .from('relationships')
        .delete()
        .eq('timeline_id', timelineId)
        .in('type', ['father', 'mother'])

      // Add new parent relationships
      const relationships = []
      if (fatherId) {
        relationships.push({
          timeline_id: timelineId,
          parent_id: fatherId,
          type: 'father'
        })
      }
      if (motherId) {
        relationships.push({
          timeline_id: timelineId,
          parent_id: motherId,
          type: 'mother'
        })
      }

      if (relationships.length > 0) {
        const { error } = await supabase
          .from('relationships')
          .insert(relationships)

        if (error) {
          console.error('Error setting parents:', error)
          return false
        }
      }

      return true
    } catch (error) {
      console.error('Error in setParents:', error)
      return false
    }
  }

  return {
    getRelationships,
    getParents,
    getChildren,
    addRelationship,
    updateRelationship,
    deleteRelationship,
    deleteAllRelationships,
    setParents
  }
}

