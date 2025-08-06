from django.shortcuts import render,redirect
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import authenticate,login,logout
from django.contrib import messages

# Create your views here.
def home(request):
    if request.method=="POST":
        username= request.POST.get('username')
        password= request.POST.get('password')
        user= authenticate(username=username, password=password)
        if user is not None:
            messages.success("login successfully..!")
            return redirect(request, 'home')
        else:
            messages.error("failed to login..relogin")
            return redirect(request,'home')

    return render(request,'home.html',{})

def about(request):
    return render(request,'about.html',{})

def register_user(request):
    if request.method == 'POST':
        form= UserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request,"registration successfully..!")
            return redirect('home')
    else:

        form=UserCreationForm()
    return render(request,'register.html',{'form':form})

def logout_user(request):
    logout(request)
    messages.success(request,"Logout successfully")
    return redirect('home')