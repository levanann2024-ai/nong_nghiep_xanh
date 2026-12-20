import { StaffModel } from './staffModel.js';
import { StaffView } from './staffView.js';

export class StaffController {
  constructor() {
    this.model = new StaffModel();
    this.root = document.querySelector('#staff-app');
    this.view = new StaffView(this.root);
    this.page = 1;
    this.query = '';
    this.searchTimer = 0;
    this.busy = false;
    this.reloadAfterCurrent = false;
    this.canManage = false;
  }

  init() {
    if (!this.root) throw new Error('Không tìm thấy vùng giao diện trang quản trị.');
    document.querySelector('main').classList.add('hidden');
    document.querySelector('footer').classList.add('hidden');
    document.querySelectorAll('.nav-link, #mobile-menu-button').forEach((element) => element.classList.add('hidden'));
    this.root.classList.remove('hidden');

    this.root.querySelector('#staff-back').addEventListener('click', () => {
      window.location.assign('/');
    });
    this.root.querySelector('#staff-refresh').addEventListener('click', () => this.loadUsers());
    this.root.querySelector('#staff-search').addEventListener('input', (event) => {
      this.query = event.target.value.trim();
      window.clearTimeout(this.searchTimer);
      this.searchTimer = window.setTimeout(() => {
        this.page = 1;
        this.loadUsers();
      }, 250);
    });
    this.root.querySelector('#staff-prev').addEventListener('click', () => {
      if (this.page > 1) {
        this.page -= 1;
        this.loadUsers();
      }
    });
    this.root.querySelector('#staff-next').addEventListener('click', () => {
      this.page += 1;
      this.loadUsers();
    });
    this.root.querySelector('#staff-users').addEventListener('click', (event) => {
      const button = event.target.closest('[data-user-id]');
      if (button) this.changeStatus(button.dataset.userId, button.dataset.banned === 'true');
    });

    window.addEventListener('auth:changed', (event) => {
      this.canManage = event.detail.user?.role === 'admin';
      this.loadUsers();
    });
    this.loadUsers();
  }

  async loadUsers() {
    if (this.busy) {
      this.reloadAfterCurrent = true;
      return;
    }
    this.busy = true;
    this.view.clearNotice();
    try {
      const result = await this.model.listUsers({ page: this.page, query: this.query });
      this.view.renderUsers(result.users, this.canManage);
      this.view.setPagination(result.page, result.hasMore);
    } catch (error) {
      this.view.renderUsers([], this.canManage);
      this.view.setPagination(this.page, false);
      this.view.showState(error instanceof Error ? error.message : 'Không thể tải danh sách người dùng.', 'error');
    } finally {
      this.busy = false;
      if (this.reloadAfterCurrent) {
        this.reloadAfterCurrent = false;
        this.loadUsers();
      }
    }
  }

  async changeStatus(userId, banned) {
    const action = banned ? 'khóa' : 'mở khóa';
    if (!window.confirm(`Bạn có chắc muốn ${action} tài khoản người dùng này không?`)) return;
    try {
      await this.model.setUserBanned(userId, banned);
      this.view.showState(banned ? 'Đã khóa tài khoản.' : 'Đã mở khóa tài khoản.');
      await this.loadUsers();
    } catch (error) {
      this.view.showState(error instanceof Error ? error.message : 'Không thể cập nhật tài khoản.', 'error');
    }
  }
}
