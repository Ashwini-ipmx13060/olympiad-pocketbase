/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  // This hook ensures role-permission mappings exist
  // It runs after any record is created and checks if we need to seed mappings
  
  // Only run once per application startup
  if (e.collection.name !== 'roles') {
    e.next();
    return;
  }
  
  try {
    // Get all permissions and roles
    const permissions = $app.findAllRecords('permissions', { expand: '' });
    const roles = $app.findAllRecords('roles', { expand: '' });
    
    if (permissions.length === 0 || roles.length === 0) {
      e.next();
      return;
    }
    
    // Create a map of permission names to IDs
    const permissionMap = {};
    permissions.forEach(p => {
      permissionMap[p.get('name')] = p.id;
    });
    
    // Create a map of role names to IDs
    const roleMap = {};
    roles.forEach(r => {
      roleMap[r.get('name')] = r.id;
    });
    
    // Define role-permission mappings
    const mappings = [
      // super_admin gets all 10 permissions
      { role: 'super_admin', permissions: ['users.manage', 'tests.create', 'tests.manage', 'questions.create', 'questions.manage', 'reports.view', 'organization.manage', 'system.manage', 'tests.take', 'results.view'] },
      // admin gets all except system.manage
      { role: 'admin', permissions: ['users.manage', 'tests.create', 'tests.manage', 'questions.create', 'questions.manage', 'reports.view', 'organization.manage', 'tests.take', 'results.view'] },
      // student gets only tests.take and results.view
      { role: 'student', permissions: ['tests.take', 'results.view'] }
    ];
    
    // Create role-permission records
    mappings.forEach(mapping => {
      const roleId = roleMap[mapping.role];
      if (!roleId) return;
      
      mapping.permissions.forEach(permName => {
        const permId = permissionMap[permName];
        if (!permId) return;
        
        // Check if this mapping already exists
        try {
          const existing = $app.findFirstRecordByFilter('role_permissions', 
            'role_id = {:roleId} && permission_id = {:permId}',
            { roleId: roleId, permId: permId }
          );
          
          if (!existing) {
            const record = new Record('role_permissions');
            record.set('role_id', roleId);
            record.set('permission_id', permId);
            $app.save(record);
          }
        } catch (err) {
          // Silently ignore if record already exists
        }
      });
    });
  } catch (err) {
    // Silently ignore errors
  }
  
  e.next();
}, 'roles');