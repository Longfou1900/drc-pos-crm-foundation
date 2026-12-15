import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Put, Query } from '@nestjs/common';
import { AuthUser, CurrentUser, ReqMeta, RequirePermissions } from '../../common/decorators';
import { AssignRoleDto, CreateAccessRequestDto, CreateRoleDto, DecisionDto, SetPermissionsDto, UserStatusDto } from './dto/rbac.dto';
import { RbacService } from './rbac.service';

@Controller()
export class RbacController {
  constructor(private rbac: RbacService) {}

  @Get('roles') @RequirePermissions('role.manage')
  roles() { return this.rbac.listRoles(); }

  @Post('roles') @RequirePermissions('role.manage')
  create(@CurrentUser() u: AuthUser, @Body() dto: CreateRoleDto, @ReqMeta() m: any) { return this.rbac.createRole(u.id, dto.name, dto.rank, m); }

  @Put('roles/:id/permissions') @RequirePermissions('role.manage')
  setPerms(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: SetPermissionsDto, @ReqMeta() m: any) {
    return this.rbac.setRolePermissions(u.id, id, dto.codes, m);
  }

  @Post('users/:id/roles') @RequirePermissions('role.assign')
  assign(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: AssignRoleDto, @ReqMeta() m: any) {
    return this.rbac.assignRole(u.id, id, dto.roleId, dto.expiresAt, m);
  }

  @Delete('users/:id/roles/:roleId') @RequirePermissions('role.assign')
  revoke(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Param('roleId', ParseUUIDPipe) roleId: string, @ReqMeta() m: any) {
    return this.rbac.revokeRole(u.id, id, roleId, m);
  }

  @Put('users/:id/status') @RequirePermissions('user.suspend')
  status(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UserStatusDto, @ReqMeta() m: any) {
    return this.rbac.setUserStatus(u.id, id, dto.status, dto.suspendedUntil, dto.reason, m);
  }

  // any signed-in user may request access
  @Post('access-requests')
  request(@CurrentUser() u: AuthUser, @Body() dto: CreateAccessRequestDto, @ReqMeta() m: any) {
    return this.rbac.createRequest(u.id, dto.roleId, dto.justification, m);
  }

  @Get('access-requests') @RequirePermissions('access_request.approve')
  list(@Query('status') status?: string) { return this.rbac.listRequests(status); }

  @Post('access-requests/:id/decision') @RequirePermissions('access_request.approve')
  decide(@CurrentUser() u: AuthUser, @Param('id', ParseUUIDPipe) id: string, @Body() dto: DecisionDto, @ReqMeta() m: any) {
    return this.rbac.decide(u.id, id, dto.decision, dto.note, dto.expiresAt, m);
  }
}
