    </main>
    <footer class="footer">
        <div class="container">
            <p>&copy; <?= date('Y') ?> <?= htmlspecialchars($site_name) ?>. 仅供个人学习使用。</p>
        </div>
    </footer>
    <script src="/assets/js/app.js"></script>
    <?php if (!empty($loadMergeJs)): ?>
    <script src="/assets/js/merge.js"></script>
    <?php endif; ?>
</body>
</html>
