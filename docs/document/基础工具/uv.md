# uv环境管理工具

### 核心优势：快、轻

## 一、Ubuntu
### （1）安装
1. 推荐方式：使用curl
	通用版本，且会安装最新的稳定版
	```bash
	curl -LsSf https://astral.sh/uv/install.sh | sh
	```
2. wget，没有curl的情况下的替代方式
```bash
  wget -qO- https://astral.sh/uv/install.sh | sh
```

### （2）配置镜像源
Ubuntu 下 `uv` 的全局配置文件路径为 `~/.config/uv/uv.toml`
如果目录不存在，手动创建
```bash
mkdir -p ~/.config/uv
touch ~/.config/uv/uv.toml
```

编辑配置文件，`sudo nano ~/.config/uv/uv.toml`
以添加清华源为例
```bash
[[index]]
name = "tsinghua"
url = "https://pypi.tuna.tsinghua.edu.cn/simple"
default = true


# 配置python安装代理（加速下载python解释器）
python-install-mirror = "https://cnb.cool/astral-sh/python-build-standalone/-/releases/download/"
```

### （3）创建和激活环境
uv官方推荐的是一项目一环境，和conda不同，不是集中式环境管理，但是我们可以创建env文件夹，模拟conda的集中式环境管理，以及在某个项目有需求时，创建专属环境（一般环境默认创建在项目根目录），这样就兼容了uv和conda的优点

1. 创建（超级快，几乎感觉不到）
	```bash
	uv venv     # 默认创建在当前项目根目录
	uv venv my_env_name     # 需要指定环境名称的话
	
	# 也可以指定python版本
	uv venv my_env_name --python=3.11
	```

2. 激活
	```bash
	# 激活
	source .venv/bin/activate        
	# 这是在项目根目录下激活环境的方式，如果是使用了类似conda的集中式环境管理，source后面跟环境的绝对目录
	
	# 退出
	deactivate
	```


### （4）日常使用
和pip几乎一样，只需要在pip指令前加上uv就好
示例：
```bash
pip:
pip install package_name
pip list

uv:
uv pip install package_name
uv pip list
```



## 二、Windows
### （1）安装
1. 打开powershell
	输入以下指令，即可安装
```bash
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

2. 添加环境变量
	C:\Users\daiwa\.local\bin
3. 验证
	如果成功输出版本号，说明安装成功（要重启终端）
```bash
uv --version
```

### （2）换源
全局配置文件路径：C:\Users\用户名\AppData\Roaming\uv\uv.toml
如果没有找到这个目录，手动创建
```bash
# PyPI 源配置：加速下载 Python 第三方包
	[[index]]
	name = "tsinghua"
	url = "https://pypi.tuna.tsinghua.edu.cn/simple"
	default = true

	# CPython 代理配置：加速 uv 下载 Python 解释器本身
	python-install-mirror = "https://cnb.cool/astral-sh/python-build-standalone/-/releases/download/"
```

### （3）创建和激活环境
1. 创建
	```bash
	uv venv      # 默认创建在项目根目录
	uv venv my_env_name      # 需要指定环境名称的话
	
	uv venv my_env_name D:\my_env
	```

2. 激活
	```bash
	# powershell
	.\.venv\Scripts\Activate.ps1
	
	# CMD
	.venv\Scripts\activate.bat
	```


### （4）日常使用
同Ubuntu