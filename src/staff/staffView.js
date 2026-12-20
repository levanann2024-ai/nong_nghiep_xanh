function makeCell(text, className = '') {
  const cell = document.createElement('td');
  cell.className = `px-4 py-3 text-sm text-stone-700 ${className}`.trim();
  cell.textContent = text || '—';
  return cell;
}

export class StaffView {
  constructor(root) {
    this.root = root;
  }

  showState(message, kind = 'info') {
    const notice = this.root.querySelector('#staff-notice');
    notice.textContent = message;
    notice.className = `mb-5 rounded-xl px-4 py-3 text-sm ${
      kind === 'error' ? 'bg-red-50 text-red-800' : 'bg-forest/5 text-forest'
    }`;
    notice.classList.remove('hidden');
  }

  clearNotice() {
    const notice = this.root.querySelector('#staff-notice');
    notice.textContent = '';
    notice.classList.add('hidden');
  }

  renderUsers(users, canManage) {
    const body = this.root.querySelector('#staff-users');
    body.replaceChildren();
    if (users.length === 0) {
      const row = document.createElement('tr');
      const cell = makeCell('Không tìm thấy người dùng phù hợp.', 'py-8 text-center');
      cell.colSpan = 5;
      row.appendChild(cell);
      body.appendChild(row);
      return;
    }

    users.forEach((user) => {
      const row = document.createElement('tr');
      row.className = 'border-t border-forest/10';
      row.append(
        makeCell(user.username),
        makeCell(user.email),
        makeCell(user.role),
        makeCell(user.is_active ? 'Đang hoạt động' : 'Đã khóa'),
      );
      const actionCell = document.createElement('td');
      actionCell.className = 'px-4 py-3 text-right';
      if (canManage) {
        const action = document.createElement('button');
        action.type = 'button';
        action.dataset.userId = user.id;
        action.dataset.banned = String(user.is_active);
        action.textContent = user.is_active ? 'Khóa tài khoản' : 'Mở khóa';
        action.className = user.is_active
          ? 'rounded-lg border border-forest/20 px-3 py-2 text-xs font-semibold text-forest hover:bg-forest/5'
          : 'rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50';
        actionCell.appendChild(action);
      } else {
        actionCell.textContent = 'Chỉ xem';
        actionCell.className += ' text-right text-xs text-stone-500';
      }
      row.appendChild(actionCell);
      body.appendChild(row);
    });
  }

  setPagination(page, hasMore) {
    this.root.querySelector('#staff-page-label').textContent = `Trang ${page}`;
    this.root.querySelector('#staff-prev').disabled = page <= 1;
    this.root.querySelector('#staff-next').disabled = !hasMore;
  }
}
