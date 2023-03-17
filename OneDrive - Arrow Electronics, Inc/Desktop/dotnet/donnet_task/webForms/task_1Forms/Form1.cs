using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace task_1Forms
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void Form1_Load(object sender, EventArgs e)
        {

        }

        private void label1_Click(object sender, EventArgs e)
        {

        }

        private void btnSubmit_Click(object sender, EventArgs e)
        {
            
            string single = cmbSingle.Text;
            string doubal = cmbDoubal.Text;
            if(single == "Prime")
            {
                lblOutput.Text= prime();
            }
            else if(single == "Amstrong")
            {
                lblOutput.Text = Amstrong();
            }
            else if(single == "Palindrom")
            {
                lblOutput.Text = Pelindrom();
            }
            else if(doubal=="Max")
            {
                lblOutput.Text = Max();
            }
            else if (doubal == "Min")
            {
                lblOutput.Text = Min();
            }


        }
        private string Max()
        {
            int no1 = int.Parse(txtNo1.Text);
            int no2 = int.Parse(txtNo2.Text);

           string resualt= no1 > no2 ? $"{no1} is a max number" : $"{no2} is a max Number ";
            return resualt;
        }

        private string Min()
        {
            int no1 = int.Parse(txtNo1.Text);
            int no2 = int.Parse(txtNo2.Text);

            string resualt = no1 > no2 ? $"{no2} is a min number" : $"{no1} is a min Number ";
            return resualt;
        }
        private string prime()
        {
            string no1 = txtNo1.Text;
           

            int No1 = int.Parse(no1);
            if(No1 %2==0)
            {
                return $"no {No1} is not prime ";
            }
            return $"no {No1} is prime";
        }

        private string Amstrong()
        {
            string no1 = txtNo1.Text;
            int  r, sum = 0;

            int No1= int.Parse(no1);
            int temp = No1;
            while (No1> 0)
            {
                r = No1 % 10;
                sum = sum + (r * r * r);
                No1 = No1 / 10;
            }
            if (temp == sum)
            {
                return $" {temp} armstrong  number ";
            }

            return $" {temp} is Not armstrong number";
        }

        private string Pelindrom()
        {
            string no1 = txtNo1.Text;


            int n = int.Parse(no1);
            int  reversed = 0, remainder, original;

            original = n;
            while (n != 0)
            {
                remainder = n % 10;
                reversed = reversed * 10 + remainder;
                n /= 10;
            }

            // palindrome if orignal and reversed are equal
            if (original == reversed)
            {
                return $"{original} is a palindrome.";

            }
            return $"{original} is not pelindrome";
        }
    }
}
