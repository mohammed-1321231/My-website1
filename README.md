# 1. ابدأ مستودع محلي
git init

# 2. أضف كل الملفات
git add .

# 3. اعمل أول commit
git commit -m "Initial commit"

# 4. اربط بالمستودع على GitHub (استبدلي USER و REPO)
git remote add origin https://github.com/USER/REPO.git

# 5. ادفع التغييرات إلى الفرع main
git branch -M main
git push -u origin main
