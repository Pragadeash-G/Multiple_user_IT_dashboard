from rest_framework import permissions

# ==================== BASE PERMISSION CLASSES ====================

class IsManagement(permissions.BasePermission):
    """
    Permission class for Management role only
    Allows access only to users with @management.com email
    """
    message = "Access restricted to Management only"
    
    def has_permission(self, request, view):
        # Check if user email ends with @management.com
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            return email.endswith('@management.com')
        return False


class IsAdmin(permissions.BasePermission):
    """
    Permission class for Admin role only
    Allows access only to users with @admin.com email
    """
    message = "Access restricted to Admin only"
    
    def has_permission(self, request, view):
        # Check if user email ends with @admin.com
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            return email.endswith('@admin.com')
        return False


class IsUser(permissions.BasePermission):
    """
    Permission class for User role only
    Allows access only to users with @user.com email
    """
    message = "Access restricted to Users only"
    
    def has_permission(self, request, view):
        # Check if user email ends with @user.com
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            return email.endswith('@user.com')
        return False


class IsManagementOrAdmin(permissions.BasePermission):
    """
    Permission class for Management or Admin roles
    Allows access to both management and admin users
    """
    message = "Access restricted to Management or Admin only"
    
    def has_permission(self, request, view):
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            return email.endswith('@management.com') or email.endswith('@admin.com')
        return False


class IsAdminOrUser(permissions.BasePermission):
    """
    Permission class for Admin or User roles
    Allows access to both admin and user roles
    """
    message = "Access restricted to Admin or User only"
    
    def has_permission(self, request, view):
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            return email.endswith('@admin.com') or email.endswith('@user.com')
        return False


class IsAuthenticated(permissions.BasePermission):
    """
    Permission class for any authenticated user
    Allows access to all roles (management, admin, user)
    """
    message = "Authentication required"
    
    def has_permission(self, request, view):
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            return any(email.endswith(domain) for domain in ['@management.com', '@admin.com', '@user.com'])
        return False


# ==================== OBJECT-LEVEL PERMISSIONS ====================

class IsOwnerOrManagement(permissions.BasePermission):
    """
    Object-level permission to only allow owners or management to edit
    Used for profile updates, personal data modifications
    """
    message = "You can only modify your own data or you must be Management"
    
    def has_object_permission(self, request, view, obj):
        # Read permissions are allowed to any authenticated user
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions only to owner or management
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            # Check if user is management
            if email.endswith('@management.com'):
                return True
            # Check if user is the owner
            if hasattr(obj, 'email'):
                return obj.email == email
        return False


class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Object-level permission for owner or admin access
    Used for attendance, tasks, reports
    """
    message = "You can only access your own data or you must be Admin/Management"
    
    def has_object_permission(self, request, view, obj):
        email = request.data.get('email') or request.query_params.get('email')
        if email:
            # Management and Admin have full access
            if email.endswith('@management.com') or email.endswith('@admin.com'):
                return True
            # Users can only access their own data
            if hasattr(obj, 'employee'):
                return obj.employee.email == email
            if hasattr(obj, 'email'):
                return obj.email == email
        return False


# ==================== CUSTOM PERMISSION HELPERS ====================

def check_role_from_email(email):
    """
    Helper function to determine role from email
    Returns: 'management', 'admin', 'user', or None
    """
    if not email:
        return None
    
    if email.endswith('@management.com'):
        return 'management'
    elif email.endswith('@admin.com'):
        return 'admin'
    elif email.endswith('@user.com'):
        return 'user'
    return None


def has_management_access(email):
    """
    Check if email has management-level access
    """
    return email and email.endswith('@management.com')


def has_admin_access(email):
    """
    Check if email has admin-level access
    """
    return email and (email.endswith('@management.com') or email.endswith('@admin.com'))


def has_user_access(email):
    """
    Check if email has user-level access
    """
    return email and email.endswith('@user.com')


# ==================== READ-ONLY PERMISSIONS ====================

class ReadOnly(permissions.BasePermission):
    """
    Permission class that allows read-only access
    Used for public data viewing
    """
    def has_permission(self, request, view):
        return request.method in permissions.SAFE_METHODS


class ManagementOrReadOnly(permissions.BasePermission):
    """
    Management can do anything, others can only read
    """
    message = "Only Management can modify this resource"
    
    def has_permission(self, request, view):
        # Read permissions for everyone
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions only for management
        email = request.data.get('email') or request.query_params.get('email')
        return email and email.endswith('@management.com')


class AdminOrReadOnly(permissions.BasePermission):
    """
    Admin/Management can do anything, others can only read
    """
    message = "Only Admin or Management can modify this resource"
    
    def has_permission(self, request, view):
        # Read permissions for everyone
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions only for admin/management
        email = request.data.get('email') or request.query_params.get('email')
        return email and (email.endswith('@management.com') or email.endswith('@admin.com'))
