Object.assign(window.Auth = window.Auth || {}, {
    logout: async () => {
        try {
            if (window.fbAuth) await window.fbAuth.signOut();
        } catch(e) {}
        window.Auth._user = null;
        [
            'palestra_user', 'hub_user_name', 'hub_user_role', 'hub_user_avatar',
            'hub_user_class', 'pm_student_class', 'pm_student_name', 'pm_student_id',
            'fanta_active_team_code'
        ].forEach(k => localStorage.removeItem(k));
        window.dispatchEvent(new CustomEvent('authChange'));
        window.location.hash = 'home';
        setTimeout(() => {
            window.location.reload();
        }, 100);
    }
});
