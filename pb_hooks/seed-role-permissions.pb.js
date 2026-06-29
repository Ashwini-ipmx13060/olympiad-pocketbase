/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  // This hook runs after permissions are created
  // We'll use it to establish role-permission relationships
  
  if (e.collection.name !== 'permissions') {
    e.next();
    return;
  }

  // Get all permissions and roles
  const permissions = $app.findAllRecords('permissions', { expand: '' });
  const roles = $app.findAllRecords('roles', { expand: '' });
  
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
    if (!roleId) return; // Skip if role doesn't exist
    
    mapping.permissions.forEach(permName => {
      const permId = permissionMap[permName];
      if (!permId) return; // Skip if permission doesn't exist
      
      // Check if this mapping already exists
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
    });
  });
  
  e.next();
}, 'permissions');